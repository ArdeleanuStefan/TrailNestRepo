package com.trailnest.api;

import com.trailnest.api.dto.GlampingDto;
import com.trailnest.api.mapper.ApiDtoMapper;
import com.trailnest.entity.Glamping;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.GlampingRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/glampings")
public class GlampingRestController {

    private final GlampingRepository glampingRepository;
    private final ApiDtoMapper mapper;

    public GlampingRestController(GlampingRepository glampingRepository, ApiDtoMapper mapper) {
        this.glampingRepository = glampingRepository;
        this.mapper = mapper;
    }

    @GetMapping
    public List<GlampingDto> list(@RequestParam(required = false) Long trailId) {
        List<Glamping> glampings = glampingRepository
                .findAll(PageRequest.of(0, 100, Sort.by("name")))
                .getContent();

        return glampings.stream()
                .map(mapper::toGlampingDto)
                .filter(dto -> trailId == null || dto.nearbyTrails().contains(String.valueOf(trailId)))
                .toList();
    }

    @GetMapping("/{id}")
    public GlampingDto getById(@PathVariable Long id) {
        Glamping glamping = glampingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Glamping cu id " + id + " nu există"));
        return mapper.toGlampingDto(glamping);
    }
}
